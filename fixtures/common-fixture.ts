import CommonUtils from '../utils/CommonUtils';
import {test as baseTest} from './pom-fixture';

type CommonFixtures = {
    commonUtils : CommonUtils;
}

export const test = baseTest.extend<CommonFixtures>({
    commonUtils: async({}, use)=>{
        use(new CommonUtils());
    }
})