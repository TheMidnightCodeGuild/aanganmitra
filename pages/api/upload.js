import { uploadToDrive, getPublicUrl } from '../../lib/googleDrive';
import formidable from 'formidable';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

const removeFile = (path) => {
  try {
    fs.unlinkSync(path);
  } catch (error) {
    console.error('Error removing temp file:', error);
  }
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const form = formidable({
    multiples: true,
    keepExtensions: true,
  });

  try {
    const [fields, files] = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        resolve([fields, files]);
      });
    });

    // Handle both single file and multiple files cases
    const fileArray = files.files ? (Array.isArray(files.files) ? files.files : [files.files]) : [];

    if (fileArray.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const uploadPromises = fileArray.map(async (file) => {
      try {
        const { fileId, webViewLink } = await uploadToDrive(file);
        const publicUrl = await getPublicUrl(fileId);
        // Clean up temp file
        removeFile(file.filepath);
        return publicUrl;
      } catch (error) {
        // Clean up temp file even if upload fails
        removeFile(file.filepath);
        throw error;
      }
    });

    const fileUrls = await Promise.all(uploadPromises);
    
    res.status(200).json({ urls: fileUrls });
  } catch (error) {
    console.error('Error processing upload:', error);
    res.status(500).json({ 
      message: 'Error uploading files', 
      error: error.message 
    });
  }
}
