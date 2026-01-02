import { Request, Response, NextFunction } from 'express';

export const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    // Implement authentication logic here
    const token = req.headers['authorization'];
    if (token) {
        // Validate token
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

// Add more middleware functions as needed
