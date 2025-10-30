import { http } from "../api/http/axios";
import { useData } from "../api/http/hooks/useData";
import { envs } from "../environment/getEnvs";

const ProductsRepository = () => {

    const baseUrl = envs.auth_url;

    const getHealthcheck = useData<String>({
        key: 'productsHealthcheck',
        fetcher: () => http.get<String>(baseUrl + `/api/v1/products/healthcheck`),
    })

    return {
        getHealthcheck,
    }
}

export default ProductsRepository;