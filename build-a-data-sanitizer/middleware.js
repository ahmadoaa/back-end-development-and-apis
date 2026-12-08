import sanitizeHtml from "sanitize-html";

export function inputCleaner(req, res, next){
    if (req.body?.username){
        req.body.username = req.body.username.toLowerCase();
    }

    if (req.body?.comment){
        req.body.comment = sanitizeHtml(req.body.comment, {
            allowedTags: [],
            allowedAttributes: {}
        });
    }

    next();
}

export function inputValidator(req, res, next){
    if (req.body?.username){
        if (req.body.username.length >= 3){
            next();
        } else {
            const error="Username must be at least 3 characters";            
            res.redirect(`/form?${error}`);
        }
    }
    else {
        next();
    }
}