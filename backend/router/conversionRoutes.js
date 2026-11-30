import { Router as _Router } from 'express';
const Router = _Router();

import {unitConverter} from '../controller/conversionController.js';

Router.post('/',unitConverter)


export {Router}


