FROM python:3.12-slim
RUN pip install --no-cache-dir numpy pandas pyarrow scipy scikit-learn numba statsmodels
ENV OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 NUMBA_NUM_THREADS=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /work
