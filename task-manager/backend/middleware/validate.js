export const errorFirer = (res, message) =>
  res.status(400).json({ error: message });

export function validateTask(req, res, next) {
  const { title, description, priority, dueDate } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return errorFirer(res, "title is required and must be a non empty string");
  }

  if (title.trim().length > 100) {
    return errorFirer(res, "title must be 100 characters or less");
  }

  if (description !== undefined && typeof description !== "string") {
    return errorFirer(res, "description must be a string");
  }

  if (priority && !["low", "medium", "high"].includes(priority)) {
    return errorFirer(res, "priority must be low medium or high");
  }

  if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
    const d = new Date(dueDate);
    if (isNaN(d.getTime())) {
      return errorFirer(res, "due date must be a valid date");
    }
  }

  next();
}
