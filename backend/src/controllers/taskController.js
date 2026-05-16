import Task from '../models/Task.js';

// @desc    Get all tasks for a board
// @route   GET /api/tasks/:boardId
// @access  Private
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ boardId: req.params.boardId, createdBy: req.user._id }).sort({ order: 1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, boardId } = req.body;

    const taskCount = await Task.countDocuments({ boardId, status });

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      boardId,
      createdBy: req.user._id,
      order: taskCount
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.createdBy.toString() !== req.user._id.toString()) {
      res.status(404);
      throw new Error('Task not found');
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.createdBy.toString() !== req.user._id.toString()) {
      res.status(404);
      throw new Error('Task not found');
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Reorder tasks (for drag and drop)
// @route   PUT /api/tasks/reorder
// @access  Private
export const reorderTasks = async (req, res, next) => {
  try {
    const { tasks } = req.body; // Array of { _id, order, status }

    const updatePromises = tasks.map((t) => 
      Task.findOneAndUpdate({ _id: t._id, createdBy: req.user._id }, { order: t.order, status: t.status })
    );

    await Promise.all(updatePromises);
    res.json({ message: 'Tasks reordered' });
  } catch (error) {
    next(error);
  }
};
