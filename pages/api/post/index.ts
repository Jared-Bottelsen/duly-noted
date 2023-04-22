import prisma from "../../../lib/prisma";

export default async function handle(req, res) {
  const { body } = req
  let result;

  if (body.isFolder) {
    result = await prisma.folder.create({
      data: {
        name: body.name,
        isFolder: true,
      }
    });
  } else if (!body.isFolder) {
    result = await prisma.page.create({
      data: {
        name: body.name,
        isFolder: body.isFolder,
      }
    })
  }

  res.json(result);
}