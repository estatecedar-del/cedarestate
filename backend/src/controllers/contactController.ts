import { Request, Response } from 'express';
import Contact from '../models/Contact.js';
import { sendContactEmail, sendCareerEmail } from '../utils/email.js';

export const submitContact = async (req: Request, res: Response) => {
  console.log('✅ Contact route hit!');
  try {
    const { name, email, phone, message } = req.body;

    console.log('📩 Contact form submitted:', { name, email });

    // Save to database
    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
      type: 'contact',
    });

    console.log('💾 Message saved to database');

    // Send email notification
    try {
      await sendContactEmail({ name, email, phone, message });
      console.log('✅ Email sent successfully!');
    } catch (emailError) {
      console.error('❌ Email failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({ message: 'Message sent successfully!', contact });
  } catch (error) {
    console.error('❌ Error in submitContact:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const submitCareer = async (req: Request, res: Response) => {
  console.log('💼 Career route hit!');
  try {
    const { name, email, phone, experience, jobTitle } = req.body;

    console.log('💼 Career application submitted:', { name, email, jobTitle });

    const contact = await Contact.create({
      name,
      email,
      phone,
      message: `Applied for: ${jobTitle}\n\nExperience: ${experience}`,
      type: 'career',
      jobTitle,
      experience,
    });

    console.log('💾 Application saved to database');

    try {
      await sendCareerEmail({ name, email, phone, jobTitle, experience });
      console.log('✅ Career email sent successfully!');
    } catch (emailError) {
      console.error('❌ Career email failed:', emailError);
    }

    res.status(201).json({ message: 'Application submitted successfully!', contact });
  } catch (error) {
    console.error('❌ Error in submitCareer:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUnreadCount = async (req: Request, res: Response) => {
  try {
    const count = await Contact.countDocuments({ read: false });
    res.json({ unread: count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Message not found' });
    }
    contact.read = true;
    await contact.save();
    res.json({ message: 'Marked as read' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteMessage = async (req: Request, res: Response) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};