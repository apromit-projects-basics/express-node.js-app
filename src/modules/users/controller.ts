// В контроллерах входящие/исходящие запросы
import { Router, Request, Response } from 'express';
import { getUserById } from './service';

const UserController = Router();

interface getUserRequest extends Request {
  params: {
    id: string
  }
}

UserController.get('/:id', async (req: getUserRequest, res: Response) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      res.status(401).send('User id is required!');
      return;
    }

    const user = await getUserById(userId);

    res.status(200).send(user);
  } catch (error) {
    res.status(400).send({
      error: "Smt happened",
      massage: 'Bad request'
    });
  }
});

export default UserController;