db:
	docker compose up

dbd:
	docker compose down

migrate:
	npm run db:migrate

studio:
	npm run studio
