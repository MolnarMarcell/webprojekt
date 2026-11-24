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

test("visszaadja a termékeket", async () => {
    const termekek = [
        { id: 1, nev: "Termék 1" }
    ];
    mockGetAll.mockResolvedValue(termekek);
    const res = createResponse();

    const result = await TermekController.getAll({ params: {} }, res);

    expect(result).toBeUndefined();
});