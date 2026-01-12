import CommonApiUtils from '../utils/CommonApiUtils';
import CommonUtils from '../utils/CommonUtils';
import {test as baseTest} from './pom-fixture';

type CommonFixtures = {
    commonUtils : CommonUtils;
    apiUtils : CommonApiUtils;
}

export const test = baseTest.extend<CommonFixtures>({
    commonUtils: async({}, use)=>{
        use(new CommonUtils());
    },
    apiUtils: async({request}, use)=>{
        use(new CommonApiUtils(request));
    }
})