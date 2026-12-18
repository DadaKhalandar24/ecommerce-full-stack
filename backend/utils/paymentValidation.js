export const isOrderOwnedByUser = (order, userId) => {
    if (!order || !userId) {
        return false;
    }

    const orderUserId = String(order.userId);
    const authenticatedUserId = String(userId);

    return orderUserId === authenticatedUserId;
};
