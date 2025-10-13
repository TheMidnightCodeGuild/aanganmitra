import { apiHandler, errorResponse, successResponse, validateFields } from '../../../lib/api-utils';
import { db } from '../../../lib/firebase';
import { doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const handler = async (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json(errorResponse('Property ID is required', null, 400));
  }

  switch (req.method) {
    case 'GET':
      return handleGet(req, res, id);
    case 'PUT':
      return handleUpdate(req, res, id);
    case 'DELETE':
      return handleDelete(req, res, id);
    default:
      return res.status(405).json(errorResponse('Method not allowed', null, 405));
  }
};

// Get a single property
const handleGet = async (req, res, id) => {
  try {
    const docRef = doc(db, 'properties', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return res.status(404).json(errorResponse('Property not found', null, 404));
    }

    res.status(200).json(successResponse({
      id: docSnap.id,
      ...docSnap.data()
    }));
  } catch (error) {
    throw error;
  }
};

// Update a property
const handleUpdate = async (req, res, id) => {
  try {
    const docRef = doc(db, 'properties', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return res.status(404).json(errorResponse('Property not found', null, 404));
    }

    const updateData = {
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    await updateDoc(docRef, updateData);

    res.status(200).json(successResponse({
      id,
      ...updateData
    }, 'Property updated successfully'));
  } catch (error) {
    throw error;
  }
};

// Delete a property
const handleDelete = async (req, res, id) => {
  try {
    const docRef = doc(db, 'properties', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return res.status(404).json(errorResponse('Property not found', null, 404));
    }

    await deleteDoc(docRef);

    res.status(200).json(successResponse(null, 'Property deleted successfully'));
  } catch (error) {
    throw error;
  }
};

export default apiHandler(handler);
