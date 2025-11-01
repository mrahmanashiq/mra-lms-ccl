import { Request, Response } from 'express';
import Resource from '../models/Resource';

// Get all resources for a video
export const getResourcesByVideo = async (req: Request, res: Response) => {
  try {
    const resources = await Resource.find({ videoId: req.params.videoId })
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Create resource
export const createResource = async (req: Request, res: Response) => {
  try {
    const resource = new Resource(req.body);
    await resource.save();
    res.status(201).json(resource);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update resource
export const updateResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json(resource);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Delete resource
export const deleteResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json({ message: 'Resource deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

