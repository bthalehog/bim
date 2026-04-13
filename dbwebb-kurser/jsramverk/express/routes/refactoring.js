var express = require('express');
var router = express.Router();

// Dynamic content via router (router.get)
router.get("/refactoring", (req, res) => {
    const data = {
        data: {
            msg: req.params.msg
        }
    };

    res.json(data);
});

module.exports = router;
