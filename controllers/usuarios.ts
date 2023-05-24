import { Request, Response } from 'express';
import { db } from '../models/Server';

export const getUsuarios = async (req: Request, res: Response) => {
  return res.status(200).send({});
}

export const getUsuario = async (req: Request, res: Response) => {
  const { id } = req.params;
  return res.status(200).send(`Obtener: ${id}`,);
}

export const postUsuario = async (req: Request, res: Response) => {
  return res.status(200).send("Post");
}

export const putUsuario = async (req: Request, res: Response) => {
  return res.status(200).send("Put");
}

export const deleteUsuario = async (req: Request, res: Response) => {
  return res.status(200).send("Delete");
}