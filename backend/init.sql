CREATE USER db_admin WITH PASSWORD '1234';

CREATE DATABASE iot OWNER db_admin;

\c iot db_admin;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE co2
(
  id         uuid                     NOT NULL DEFAULT uuid_generate_v4(),
  ppm        int                      NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id)
);

CREATE TABLE humidity
(
  id         uuid                     NOT NULL DEFAULT uuid_generate_v4(),
  percent    float                    NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id)
);

CREATE TABLE motion_detec
(
  id         uuid                     NOT NULL DEFAULT uuid_generate_v4(),
  signal     boolean                  NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id)
);

CREATE TABLE temperature
(
  id         uuid                     NOT NULL DEFAULT uuid_generate_v4(),
  created_at timestamp with time zone NOT NULL DEFAULT NOW(),
  degree     float                    NOT NULL,
  PRIMARY KEY (id)
);