interface EnvVars {
    products_url: string
}

export const envs: EnvVars = {
    products_url: import.meta.env.VITE_PRODUCTS_MICROSERVICE_URL,
}