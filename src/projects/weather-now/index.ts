import { defineProject } from '../../lib/factories';
import { weatherNowMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';

export const weatherNow = defineProject(weatherNowMeta, [post01, post02, post03]);

export default weatherNow;
