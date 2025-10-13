import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { db, storage } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';

export default function PropertyForm() {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const uploadImagesToFirebase = async () => {
    if (images.length === 0) throw new Error('No images selected');
    const uploadTasks = images.map(file => {
      const imageRef = ref(storage, `properties/${Date.now()}_${file.name}`);
      return new Promise((resolve, reject) => {
        const uploadTask = uploadBytesResumable(imageRef, file);
        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(Math.round(progress));
          },
          reject,
          async () => {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadURL);
          }
        );
      });
    });
    return Promise.all(uploadTasks);
  };

  const onSubmit = async (data) => {
    try {
      setUploading(true);
      setUploadProgress(0);

      // Input validation
      if (!data.locationLink.match(/^https?:\/\/[^\s/$.?#].[^\s]*$/)) {
        throw new Error('Location link must be a valid URL');
      }
      if (Number(data.price) <= 0) {
        throw new Error('Price must be positive');
      }

      const imageUrls = await uploadImagesToFirebase();
      const docRef = await addDoc(collection(db, 'properties'), {
        ...data,
        price: Number(data.price),
        images: imageUrls,
        createdAt: new Date().toISOString(),
      });

      reset();
      setImages([]);
      setUploading(false);
      alert('Property added successfully!');
    } catch (err) {
      setUploading(false);
      alert(err.message || 'Error adding property. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Property</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Owner Name
              <input
                type="text"
                {...register('nameOfOwner', { required: 'Owner name is required' })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </label>
            {errors.nameOfOwner && (
              <p className="mt-1 text-sm text-red-600">{errors.nameOfOwner.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Exact Location
              <input
                type="text"
                {...register('exactLocation', { required: 'Location is required' })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </label>
            {errors.exactLocation && (
              <p className="mt-1 text-sm text-red-600">{errors.exactLocation.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Location Link
              <input
                type="url"
                {...register('locationLink', { required: 'Location link is required' })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </label>
            {errors.locationLink && (
              <p className="mt-1 text-sm text-red-600">{errors.locationLink.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price
              <input
                type="number"
                {...register('price', { required: 'Price is required', valueAsNumber: true })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </label>
            {errors.price && (
              <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Images
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="mt-1 block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-indigo-50 file:text-indigo-700
                  hover:file:bg-indigo-100"
              />
            </label>
            {images.length > 0 && (
              <p className="mt-2 text-sm text-gray-500">
                {images.length} {images.length === 1 ? 'image' : 'images'} selected
              </p>
            )}
            {uploading && (
              <p className="mt-2 text-sm text-blue-600">
                Uploading images... {uploadProgress}%
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
          >
            {uploading ? 'Uploading...' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}
