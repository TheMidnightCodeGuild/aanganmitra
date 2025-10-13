import { apiHandler, errorResponse, successResponse, validateFields } from '../../../lib/api-utils';
import { db } from '../../../lib/firebase';
import { collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';

const handler = async (req, res) => {
  switch (req.method) {
    case 'POST':
      return handleCreate(req, res);
    case 'GET':
      return handleList(req, res);
    default:
      return res.status(405).json(errorResponse('Method not allowed', null, 405));
  }
};

// Create a new property
const handleCreate = async (req, res) => {
  try {
    const requiredFields = ['nameOfOwner', 'exactLocation', 'locationLink', 'price', 'images'];
    validateFields(req.body, requiredFields);

    const propertyData = {
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, 'properties'), propertyData);
    
    res.status(201).json(successResponse({
      id: docRef.id,
      ...propertyData
    }, 'Property created successfully'));
  } catch (error) {
    throw error;
  }
};

// List properties with pagination
const handleList = async (req, res) => {
  try {
    const { page = 1, pageSize = 10 } = req.query;
    const pageNumber = parseInt(page);
    const size = parseInt(pageSize);

    const propertiesRef = collection(db, 'properties');
    const q = query(
      propertiesRef,
      orderBy('createdAt', 'desc'),
      limit(size)
    );

    const snapshot = await getDocs(q);
    const properties = [];
    
    snapshot.forEach((doc) => {
      properties.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.status(200).json(successResponse({
      properties,
      pagination: {
        page: pageNumber,
        pageSize: size,
        total: properties.length,
      }
    }));
  } catch (error) {
    throw error;
  }
};

export default apiHandler(handler);
