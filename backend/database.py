from sqlalchemy import create_engine

DATABASE_URL = "mysql+pymysql://root:4847@localhost/supplychainx"

engine = create_engine(DATABASE_URL)