import ProductsRepository from "../../../repositories/ProductsRepository";

export const Home = () => {
    const { getHealthcheck } = ProductsRepository();
    const { data } = getHealthcheck;

    const content = data
        ? typeof data === "string"
            ? data
            : JSON.stringify(data, null, 2)
        : "Cargando...";
    
    return (
        <div className="flex min-h-screen items-center justify-center">
            <pre className="max-w-2xl whitespace-pre-wrap break-words text-center text-2xl font-semibold text-gray-800">
                {content}
            </pre>
        </div>
    );
};
