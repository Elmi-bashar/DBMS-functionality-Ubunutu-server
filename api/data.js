import { Router } from 'express';
import {
  getAllData,
  getDataById,
  addData,
  updateData,
  deleteDataById,
  getUsersRecords
} from '../db/mongodb.js';


let router = Router()

router.get('/', async (req, res) => {
    res.json( await getAllData() )
})

router.get('/users_records', async (req, res) => {
    res.json( await getUsersRecords() )
})

router.get('/:id', async (req, res) => {
    res.json( await getDataById(req.params.id) )
})

router.post('/', async (req, res) => {
    let [exist] = await getDataById(req.body.id)
    if( exist ) {
        res.status(409).json( {"error": "record already exists"});
    } else {
        let result = await addData(req.body);
        if(result)
            res.json(req.body);
        else
            res.status(500).json({"error": "unknown database error"})
    }
})

router.put('/:id', async (req, res) => {
    const id = req.params.id;

    let [exist] = await getDataById(id);
    if (!exist) {
        return res.status(404).json({ error: 'record not found' });
    }

    const result = await updateData(id, req.body);
    if (result.affectedRows === 1) {
        res.json({ id, ...req.body });
    } else {
        res.status(500).json({ error: 'unknown database error' });
    }
});

router.delete('/:id', async (req, res) => {
    const id = req.params.id;

    let [exist] = await getDataById(id);
    if (!exist) {
        return res.status(404).json({ error: 'record not found' });
    }

    const result = await deleteDataById(id);
    if (result.affectedRows === 1) {
        res.status(204).end();
    } else {
        res.status(500).json({ error: 'unknown database error' });
    }
});


export default router;