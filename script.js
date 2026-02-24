function getMax(arr) {
    var max = arr[0]

    for (var g = 1; g < arr.length; g++) {
        if (arr[g] > max) {
            max = arr[g]
        }
    }
    return max;
}
console.log(getMax([5, 12, 8, 113, 44]));
console.log(getMax([1, 1, 1, 0]));
console.log(getMax([0, 0, 0, 0, 3]));


