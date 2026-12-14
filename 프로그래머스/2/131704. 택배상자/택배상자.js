function solution(order) {
    let belt = [];
    let cur = 1;
    let result = 0;
    
    for (const box of order) {
        while (cur <= box) {
            belt.push(cur++);
        }
        if (belt.pop() === box) {
            result++;
        } else break;
    }
    return result;
}
