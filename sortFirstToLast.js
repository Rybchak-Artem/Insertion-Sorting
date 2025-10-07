let numSort = []
for(let i = 0 ; i < 100; i++) {
    numSort[i] = Math.round(Math.random() * 100 - 50)
}

function sortFirstToLast(arrayToSort) {
    for (let i = 1; i < arrayToSort.length; i++) {
        let savedElement = arrayToSort[i];
        let j;
        for (j = i - 1; j >= 0 && arrayToSort[j] > savedElement; j--) {
            arrayToSort[j + 1] = arrayToSort[j];
        }
        arrayToSort[j + 1] = savedElement;
    }
    return arrayToSort;
}

const sortedArr = sortFirstToLast(numSort);
console.log({ sortedArr });