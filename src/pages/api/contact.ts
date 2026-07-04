import type { NextApiRequest, NextApiResponse } from 'next';

type ResponseData = {
  message: string;
  success?: boolean;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  console.log('Contact form submission:', { name, email, phone, message });

  res.status(200).json({ message: 'Message received! We will contact you soon.', success: true });
}