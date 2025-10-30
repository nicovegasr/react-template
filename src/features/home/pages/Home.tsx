import ProductsRepository from "../../../repositories/AuthRepository";

export const Home = () => {
    const { getHealthcheck } = ProductsRepository();
    const { data } = getHealthcheck;

    return (
        <main className="flex min-h-screen items-center justify-center">
            <p className="text-2xl font-semibold text-gray-800 text-center">
                {data ?? ""}
            </p>
        </main>
    );
};
