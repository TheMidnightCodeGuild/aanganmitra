import { apiHandler, errorResponse, successResponse } from '../../../lib/api-utils';
import { uploadToDrive, getPublicUrl } from '../../../lib/googleDrive';
import formidable from 'formidable';

export const config = {
  api: {
    bodyParser: false,
  },
};

const handler = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json(errorResponse('Method not allowed', null, 405));
  }

  const form = formidable({
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowEmptyFiles: false,
    multiples: true,
  });

  try {
    // Parse the form data
    const [fields, files] = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        resolve([fields, files]);
      });
    });

    // Handle multiple files
    const uploadedFiles = Array.isArray(files.files) ? files.files : [files.files];
    
    // Validate files
    if (!uploadedFiles.length) {
      return res.status(400).json(errorResponse('No files uploaded', null, 400));
    }

    // Upload each file to Google Drive
    const uploadPromises = uploadedFiles.map(async (file) => {
      try {
        const { fileId, webViewLink } = await uploadToDrive(file);
        const publicUrl = await getPublicUrl(fileId);
        return {
          originalName: file.originalFilename,
          url: publicUrl,
          fileId,
        };
      } catch (error) {
        console.error(`Error uploading file ${file.originalFilename}:`, error);
        throw error;
      }
    });

    const uploadedUrls = await Promise.all(uploadPromises);
    
    res.status(200).json(successResponse({
      files: uploadedUrls,
    }, 'Files uploaded successfully'));
    
  } catch (error) {
    console.error('Error processing upload:', error);
    res.status(500).json(errorResponse(
      'Error uploading files',
      error,
      500
    ));
  }
};

export default apiHandler(handler);
