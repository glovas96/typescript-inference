export function area(shape) {
    if (shape.kind === 'circle')
        return Math.PI * shape.r ** 2;
    return shape.w * shape.h;
}
export function parseId(raw) {
    if (typeof raw === 'string')
        return Number.parseInt(raw, 10);
    return raw;
}
