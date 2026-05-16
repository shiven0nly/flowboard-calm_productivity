import Board from '../models/Board.js';

// @desc    Get all boards for user
// @route   GET /api/boards
// @access  Private
export const getBoards = async (req, res, next) => {
  try {
    const boards = await Board.find({ owner: req.user._id });
    res.json(boards);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new board
// @route   POST /api/boards
// @access  Private
export const createBoard = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title) {
      res.status(400);
      throw new Error('Please add a board title');
    }

    const board = await Board.create({
      title,
      owner: req.user._id,
    });

    res.status(201).json(board);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single board by ID
// @route   GET /api/boards/:id
// @access  Private
export const getBoardById = async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.id);

    if (board && board.owner.toString() === req.user._id.toString()) {
      res.json(board);
    } else {
      res.status(404);
      throw new Error('Board not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a board
// @route   DELETE /api/boards/:id
// @access  Private
export const deleteBoard = async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.id);

    if (board && board.owner.toString() === req.user._id.toString()) {
      await board.deleteOne();
      res.json({ message: 'Board removed' });
    } else {
      res.status(404);
      throw new Error('Board not found');
    }
  } catch (error) {
    next(error);
  }
};
