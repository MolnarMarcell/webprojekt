import TermekModel from '../models/termekModel.js';

const TermekController = {
    async getAll(req, res) {
        try {
            const termekek = await TermekModel.getAll();
            res.json(termekek);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Hiba történt a termékekkel!" })
        }
    },
    async getById(req, res) {
        const { id } = req.params;
        try {
            const termek = await TermekModel.getById(id);
            if (!termek) {
                return res.status(404).json({ error: "Termék nem található!" });
            }
            res.json(termek);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Hiba történt a termék lekérdezésekor!" });
        }
    }
}

export default TermekController;