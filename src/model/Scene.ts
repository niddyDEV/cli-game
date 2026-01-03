import { Action } from './Action';

export interface Scene {
    id: string,
    description: string,
    actions: Action[]
} 
