import { Request, Response } from 'express';
import { SomeService } from '../services/index';

class SomeController {
    private someService: SomeService;

    constructor() {
        this.someService = new SomeService();
    }

    public async getSomeData(req: Request, res: Response): Promise<void> {
        try {
            const data = await this.someService.fetchData();
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching data' });
        }
    }

    public async createSomeData(req: Request, res: Response): Promise<void> {
        try {
            const newData = await this.someService.createData(req.body);
            res.status(201).json(newData);
        } catch (error) {
            res.status(500).json({ message: 'Error creating data' });
        }
    }
}

export { SomeController };