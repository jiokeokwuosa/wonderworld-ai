export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: () => [...productKeys.lists()] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (productId: string) => [...productKeys.details(), productId] as const,
  reviews: (productId: string) =>
    [...productKeys.detail(productId), "reviews"] as const,
};

export const chatKeys = {
  all: ["chat"] as const,
};
