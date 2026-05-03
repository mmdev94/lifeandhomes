# Multi-stage build for Django app
FROM python:3.11-slim AS builder

# Install build dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Install Poetry
RUN pip install --no-cache-dir poetry

# Configure Poetry
RUN poetry config virtualenvs.create false

WORKDIR /app

# Copy Poetry files first (for layer caching)
COPY pyproject.toml poetry.lock ./

# Update poetry lock file and install dependencies
RUN poetry lock && \
    poetry install --without=infrastructure --no-cache --no-root && \
    pip cache purge

# Production stage
FROM python:3.11-slim

# Install runtime dependencies only
RUN apt-get update && apt-get install -y \
    libpq5 \
    && rm -rf /var/lib/apt/lists/* \
    && apt-get clean

# Create non-root user
RUN groupadd -r django && useradd -r -g django django

WORKDIR /app

# Copy Python packages from builder stage
COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin

# Copy application code
COPY --chown=django:django . .

# Create static files directory
RUN mkdir -p /app/staticfiles && chown django:django /app/staticfiles

# Set environment variables
ENV DJANGO_SETTINGS_MODULE=lifeandhomes.settings
ENV PYTHONPATH=/app
ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1
ENV DJANGO_COLLECTSTATIC_NOINPUT=1

# Switch to non-root user
USER django


# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health-check/', timeout=5)" || exit 1

# Run static files collection, migrations, seed data, and start server
CMD ["sh", "-c", "python manage.py collectstatic --noinput && python manage.py migrate && python manage.py seed_data && python manage.py runserver 0.0.0.0:8000"]
