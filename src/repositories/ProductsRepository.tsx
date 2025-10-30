import { http } from "../api/http/axios";
import { useData } from "../api/http/hooks/useData";
import { envs } from "../environment/getEnvs";

const ProductsRepository = () => {

    const baseUrl = envs.products_url;

    const getHealthcheck = useData<Object>({
        key: 'productsHealthcheck',
        fetcher: () => http.get<Object>(baseUrl + `/actuator/health`),
    })

    return {
        getHealthcheck,
    }
}

export default ProductsRepository;