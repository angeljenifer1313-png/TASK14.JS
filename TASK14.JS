//01

function checkNumber(num) {
    return new Promise(function(resolve, reject) {
        if (num > 0) {
            resolve("Number is positive");
        } else {
            reject("Number is not positive");
        }
    });
}

async function displayResult() {
    try {
        let result = await checkNumber(5);
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

displayResult();