import { knex } from "knex";
import config from "../../knexfile";

export const db = knex(config);

db.raw("PRAGMA foreign_keys = ON;");
