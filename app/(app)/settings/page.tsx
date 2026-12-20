"use client";

import { PageHeader } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { seed, type Order } from "@/lib/orders";
import { t } from "@/lib/ui-text";
import { useCollection } from "@/lib/use-collection";

// EXAMPLE CONTENT
export default function Settings() {
  const orders = useCollection<Order>("orders", seed);

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(orders.rows, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "orders.json" }).click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHeader title="Настройки" />
      <div className="divide-y divide-line border-y border-line">
        <Row title="Копия данных" text="Заказы хранятся только в этом браузере. Сохраните файл, чтобы не потерять их.">
          <Button variant="secondary" onClick={download}>
            Скачать
          </Button>
        </Row>
        <Row title="Удалить все заказы" text="Список станет пустым. Вернуть его можно будет только из файла.">
          <Dialog title="Удалить все заказы?" description="Это действие нельзя отменить." trigger={<Button variant="danger">Удалить</Button>}>
            <div className="flex justify-end gap-2">
              <DialogClose render={<Button variant="quiet">{t.cancel}</Button>} />
              <DialogClose
                render={
                  <Button
                    variant="danger"
                    onClick={() => {
                      orders.clear();
                      toast("Заказы удалены");
                    }}
                  >
                    Удалить все
                  </Button>
                }
              />
            </div>
          </Dialog>
        </Row>
      </div>
    </>
  );
}

function Row({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 py-6">
      <div className="grid max-w-[52ch] gap-1">
        <h2 className="font-medium">{title}</h2>
        <p className="text-muted">{text}</p>
      </div>
      {children}
    </section>
  );
}
