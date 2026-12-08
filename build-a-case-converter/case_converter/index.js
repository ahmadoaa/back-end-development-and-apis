function getUpperCase(str){
    return str.toUpperCase();
}

function getLowerCase(str){
    return str.toLowerCase();
}

function getSentenceCase(str){
    if (str.length < 1){
        return str;
    }

    let ret = str.charAt(0).toUpperCase();

    if (str.length > 1){
        ret += str.slice(1).toLowerCase();
    }

    return ret;
}

function getProperCase(str){
    return str.split(' ').map(word=>getSentenceCase(word)).join(' ');
}

module.exports = {
    getUpperCase,
    getLowerCase,
    getSentenceCase,
    getProperCase
};