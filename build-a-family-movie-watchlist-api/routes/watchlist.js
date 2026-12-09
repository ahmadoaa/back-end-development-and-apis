import express from "express";

import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.get("/:userId", (req, res) => {
    const userWatchlist = getWatchlist(Number(req.params.userId));
    return res.status(200).json(userWatchlist);
});

router.post("/:userId/movies", authorizeModification, (req, res) => {    
    addMovie(Number(req.params.userId), req.body);
    return res.status(201).json({ message: "Movie added to user watchlist" });
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    updateMovie(
        Number(req.params.userId), 
        Number(req.params.movieId),
        req.body
    );

    return res.status(200).json({ message: "Movie updated" });
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    deleteMovie(
        Number(req.params.userId), 
        Number(req.params.movieId)
    );

    return res.status(200).json({ message: "Movie updated" });
});

export default router;

/*

When an authenticated user with the parent role makes a PUT request to 
/api/watchlist/:userId/movies/:movieId, the server should return a 200 status 
and update the movie on that user's watchlist.

When an authenticated user with the child role makes a PUT request to 
/api/watchlist/:userId/movies/:movieId where :userId belongs to another user, 
the server should return a 403 status.

When an authenticated user with the child role makes a PUT request to 
/api/watchlist/:userId/movies/:movieId where :userId is their own, 
the server should return a 200 status and update the movie.

When an authenticated user with the parent role makes a DELETE request to 
/api/watchlist/:userId/movies/:movieId, the server should return a 200 status 
and remove the movie from that user's watchlist.

When an authenticated user with the child role makes a DELETE request to 
/api/watchlist/:userId/movies/:movieId where :userId belongs to another user, 
the server should return a 403 status.

When an authenticated user with the child role makes a DELETE request to 
/api/watchlist/:userId/movies/:movieId where :userId is their own, 
the server should return a 200 status and remove the movie.
*/

