const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

// router.route: Same path ke liye multiple methods define karne ke liye use hota hai
router.route("/")
    .get(wrapAsync(listingsController.index))
    .post(
        isLoggedIn,
        validateListing, //passing as middleware
        upload.single("listing[image][url]"),
        wrapAsync(listingsController.addListing)
    );

// Create route
router.get("/new", isLoggedIn, listingsController.renderNewForm);

// filtered Listings
router.get("/category/:category",listingsController.filteredListings);

// search Listing
router.get("/search", listingsController.searchListings);

router.route("/:id")
    .get(wrapAsync(listingsController.showListings))
    .put(isLoggedIn, isOwner, upload.single("listing[image][url]"), validateListing, wrapAsync(listingsController.updateListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingsController.deleteListing));

// Edit Route
router.get("/:id/edit", isOwner, wrapAsync(listingsController.renderEditForm));

module.exports = router;