
export const createMatrix = (rows, cols, random = false) => {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push(random ? Math.floor(Math.random() * 10) : 0);
        }
        matrix.push(row);
    }
    return matrix;
};

export const applyPadding = (matrix, padding) => {
    if (padding === 0) return matrix;
    const rows = matrix.length;
    const cols = matrix[0].length;
    const newRows = rows + 2 * padding;
    const newCols = cols + 2 * padding;
    const newMatrix = createMatrix(newRows, newCols, false); // Fill with 0s

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            newMatrix[i + padding][j + padding] = matrix[i][j];
        }
    }
    return newMatrix;
};

export const computeOutput = (inputMatrix, config) => {
    const { type, kernelSize, stride, padding, weights } = config; // type: 'max', 'avg', 'conv'

    const paddedInput = applyPadding(inputMatrix, padding);
    const rows = paddedInput.length;
    const cols = paddedInput[0].length;

    const outRows = Math.floor((rows - kernelSize) / stride) + 1;
    const outCols = Math.floor((cols - kernelSize) / stride) + 1;

    const output = [];
    const operations = []; // Trace of operations for visualization

    for (let i = 0; i < outRows; i++) {
        const outputRow = [];
        for (let j = 0; j < outCols; j++) {
            const startRow = i * stride;
            const startCol = j * stride;

            let val = 0;
            let opsDetail = "";

            const windowValues = [];

            if (type === 'max' || type === 'avg') {
                let sum = 0;
                let maxVal = -Infinity;

                for (let ki = 0; ki < kernelSize; ki++) {
                    for (let kj = 0; kj < kernelSize; kj++) {
                        const v = paddedInput[startRow + ki][startCol + kj];
                        windowValues.push(v);
                        sum += v;
                        if (v > maxVal) maxVal = v;
                    }
                }

                if (type === 'max') {
                    val = maxVal;
                    opsDetail = `Max(${windowValues.join(', ')})`;
                } else {
                    val = parseFloat((sum / (kernelSize * kernelSize)).toFixed(2));
                    opsDetail = `Avg(${windowValues.join(', ')})`;
                }
            } else if (type === 'conv') {
                let sum = 0;
                let terms = [];
                for (let ki = 0; ki < kernelSize; ki++) {
                    for (let kj = 0; kj < kernelSize; kj++) {
                        const inputVal = paddedInput[startRow + ki][startCol + kj];
                        const weightVal = weights[ki][kj];
                        sum += inputVal * weightVal;
                        terms.push(`${inputVal}*${weightVal}`);
                    }
                }
                val = sum; // Optionally add bias
                opsDetail = `Sum(${terms.join(' + ')})`;
            }

            outputRow.push(val);
            operations.push({
                outputRow: i,
                outputCol: j,
                inputRowStart: startRow, // Note: these are indices in the PADDED matrix
                inputColStart: startCol,
                value: val,
                detail: opsDetail
            });
        }
        output.push(outputRow);
    }

    return { output, operations, paddedInput, outDimensions: { rows: outRows, cols: outCols } };
};
