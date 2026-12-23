-- CREATE USER ID SEQUENCE
CREATE SEQUENCE user_id_seq
    START WITH 1
    INCREMENT BY 1;

-- CREATE THREAD ID SEQUENCE
CREATE SEQUENCE thread_id_seq
    START WITH 101
    INCREMENT BY 1;

-- SYNCHRONIZE USER SEQUENCE WITH EXISTING DATA
SELECT setval(
    'user_id_seq',
    COALESCE(
        (
            SELECT MAX(SUBSTRING(id FROM 2)::BIGINT)
            FROM users
            WHERE id ~ '^U[0-9]+$'
        ),
        0
    ) + 1,
    false
);

-- SYNCHRONIZE THREAD SEQUENCE WITH EXISTING DATA
SELECT setval(
    'thread_id_seq',
    COALESCE(
        (
            SELECT MAX(SUBSTRING(id FROM 2)::BIGINT)
            FROM threads
            WHERE id ~ '^T[0-9]+$'
        ),
        100
    ) + 1,
    false
);

-- CREATE USER ID GENERATOR
CREATE FUNCTION generate_user_id()
RETURNS TEXT
LANGUAGE SQL
VOLATILE
AS $$
    SELECT 'U' || LPAD(
        number::TEXT,
        GREATEST(3, LENGTH(number::TEXT)),
        '0'
    )
    FROM nextval('user_id_seq') AS number;
$$;

-- CREATE THREAD ID GENERATOR
CREATE FUNCTION generate_thread_id()
RETURNS TEXT
LANGUAGE SQL
VOLATILE
AS $$
    SELECT 'T' || LPAD(
        number::TEXT,
        GREATEST(3, LENGTH(number::TEXT)),
        '0'
    )
    FROM nextval('thread_id_seq') AS number;
$$;

-- UPDATE TABLE DEFAULT VALUES
ALTER TABLE "users"
ALTER COLUMN "id" SET DEFAULT generate_user_id();

ALTER TABLE "threads"
ALTER COLUMN "id" SET DEFAULT generate_thread_id();