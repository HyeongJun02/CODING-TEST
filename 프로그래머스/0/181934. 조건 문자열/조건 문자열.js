function solution(ineq, eq, n, m) {
    const strict = ineq === ">" ? n > m : n < m;
    return Number(strict || (eq === "=" && n === m));
}