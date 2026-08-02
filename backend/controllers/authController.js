import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

//Generate JWT token
const generateToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
    try {
    }catch (error) {
        next(error);
    }
};

 // @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
    try {
    }catch (error) {
        next(error);
    }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private     

export const getProfile = async (req, res, next) => {
    try {
    }catch (error) {
        next(error);
    };

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private     

export const updateProfile = async (req, res, next) => {
    try {
    }catch (error) {
        next(error);
    };

// @desc    Change user password
// @route   PUT /api/auth/change-password
// @access  Private 

export const changePassword = async (req, res, next) => {
    try {
    }catch (error) {
        next(error);
  };

