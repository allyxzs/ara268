.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara268 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara268 demo

grafico:
	./bin/ara268 grafico assets/grafico.svg

serve:
	./bin/ara268 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara268 grafico /tmp/ara268-grafico-check.svg
	diff assets/grafico.svg /tmp/ara268-grafico-check.svg
	./bin/ara268 demo > /dev/null
	./bin/ara268 organizar exemplo/comunidade.json > /dev/null

clean:
	rm -rf node_modules dist
