import { jest, test, expect } from "@jest/globals";

const mockGetAll = jest.fn();
const mockgetbyId = jest.fn();
const mockCreate = jest.fn();

jest.unstable_mockModule("../models/termekModel.js", () => ({
    default: {
        getAll: mockGetAll,
        getById: mockgetbyId,
        create: mockCreate
    }
}));

const createResponse = () => {
    const res = {
        status: jest.fn(),
        json: jest.fn(),
    };
    res.status.mockReturnValue(res);
    res.json.mockReturnValue(res);
    return res;
};

const { default: TermekController } = await import("./termekController.js");

// test("visszaadja a termékeket", async () => {
//     const termekek = [
//         { id: 1, nev: "Termék 1" }
//     ];
//     mockGetAll.mockResolvedValue(termekek);
//     const res = createResponse();

//     await TermekController.getAll({ params: {} }, res);

//     expect(mockGetAll).toHaveBeenCalledTimes(1);
//     expect(res.status).toHaveBeenCalledWith(200);
//     expect(res.json).not.toHaveBeenCalledWith();
// });

test("GetAll Termékmodel error", async () => {
    mockGetAll.mockRejectedValue(new Error("Database error"));
    const res = createResponse();

    await TermekController.getAll({ params: {} }, res);

    expect(mockGetAll).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Hiba történt a termékekkel!" });
});

test("GetById Termékmodel error", async () => {
    mockgetbyId.mockRejectedValue(new Error("Database error"));
    const res = createResponse();

    await TermekController.getById({ params: { id: 1 } }, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: "Hiba történt a termék lekérdezésekor!" });
});

test("GetById termék found", async () => {
    const termek = { id: 1, nev: "Termék 1" };
    mockgetbyId.mockResolvedValue(termek);
    const res = createResponse();

    await TermekController.getById({ params: { id: 1 } }, res);

    expect(res.status).not.toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(termek);
});