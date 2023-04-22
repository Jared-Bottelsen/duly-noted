import prisma from "../../../lib/prisma"
import cookie from 'cookie';

export default async function handler(req, res) {
  const cookies = cookie.parse(req.headers.cookie || '')
  const token = process.env.NODE_ENV === 'development'
    ? cookies['next-auth.session-token']
    : cookies['__Secure-next-auth.session-token'];

  if (token) {
    const session = await prisma.session.findUnique({where: {sessionToken: token}})
    res.status(200).json({userId: session?.userId})  
  } else {
    res.status(401).json('No Session Found')
  }
}