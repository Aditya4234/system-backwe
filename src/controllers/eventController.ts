import { Response } from 'express';
import { Event, IEvent } from '../models/Event';
import { AuthRequest } from '../middleware/authMiddleware';

export const getEvents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const events = await Event.find(filter as Record<string, string>).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, date, location, description, type } = req.body;
    const event = await Event.create({ title, date, location, description, type });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};