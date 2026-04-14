import {
  createMealLog,
  deleteMealLog,
  getMealLogsByDate,
  updateMealLog,
} from "./firestoreService.js";

const mocks = {
  addDoc: jest.fn(),
  collection: jest.fn(() => "collection-ref"),
  deleteDoc: jest.fn(),
  doc: jest.fn(() => "doc-ref"),
  getDocs: jest.fn(),
  query: jest.fn(() => "query-ref"),
  serverTimestamp: jest.fn(() => "timestamp"),
  updateDoc: jest.fn(),
  where: jest.fn(() => "where-clause"),
};

jest.mock("firebase/firestore", () => ({
  addDoc: (...args) => mocks.addDoc(...args),
  collection: (...args) => mocks.collection(...args),
  deleteDoc: (...args) => mocks.deleteDoc(...args),
  doc: (...args) => mocks.doc(...args),
  getDocs: (...args) => mocks.getDocs(...args),
  query: (...args) => mocks.query(...args),
  serverTimestamp: (...args) => mocks.serverTimestamp(...args),
  updateDoc: (...args) => mocks.updateDoc(...args),
  where: (...args) => mocks.where(...args),
}));

jest.mock("./firebase.js", () => ({
  db: "db-ref",
}));

describe("firestoreService", () => {
  beforeEach(() => {
    Object.values(mocks).forEach((mock) => mock.mockClear());
  });

  test("creates a meal log", async () => {
    await createMealLog("uid-1", { mealName: "Salad", calories: 300, date: "2026-04-14" });
    expect(mocks.collection).toHaveBeenCalled();
    expect(mocks.addDoc).toHaveBeenCalled();
  });

  test("updates and deletes meal log", async () => {
    await updateMealLog("uid-1", "log-1", { mealName: "Soup" });
    await deleteMealLog("uid-1", "log-1");
    expect(mocks.updateDoc).toHaveBeenCalledWith("doc-ref", { mealName: "Soup" });
    expect(mocks.deleteDoc).toHaveBeenCalledWith("doc-ref");
  });

  test("gets logs by date", async () => {
    mocks.getDocs.mockResolvedValue({
      docs: [{ id: "1", data: () => ({ mealName: "Eggs", date: "2026-04-14" }) }],
    });

    const logs = await getMealLogsByDate("uid-1", "2026-04-14");
    expect(mocks.where).toHaveBeenCalledWith("date", "==", "2026-04-14");
    expect(logs[0].mealName).toBe("Eggs");
  });
});
