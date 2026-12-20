"use client";

import { useState } from "react";
import { Ellipsis, Pencil, Plus, Trash2 } from "lucide-react";
import { Empty, PageHeader } from "@/components/app/app-shell";
import { DataTable } from "@/components/app/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose } from "@/components/ui/dialog";
import { Input, Select } from "@/components/ui/field";
import { Menu } from "@/components/ui/menu";
import { toast } from "@/components/ui/toast";
import { day, money, seed, statuses, type Order, type Status } from "@/lib/orders";
import { t } from "@/lib/ui-text";
import { useCollection } from "@/lib/use-collection";

// EXAMPLE CONTENT: a full working list. Search, filter, sort, add, edit, delete with undo.
export default function Orders() {
  const orders = useCollection<Order>("orders", seed);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  // null is a new order. It stays set while the dialog fades out, so the title does not flicker.
  const [editing, setEditing] = useState<Order | null>(null);
  const [open, setOpen] = useState(false);

  const needle = query.trim().toLowerCase();
  const rows = orders.rows.filter(
    (order) =>
      (status === "all" || order.status === status) && `${order.client} ${order.item}`.toLowerCase().includes(needle),
  );

  function edit(order: Order | null) {
    setEditing(order);
    setOpen(true);
  }

  function save(values: Omit<Order, "id">) {
    if (editing) orders.update(editing.id, values);
    else orders.add(values);
    setOpen(false);
    toast("Заказ сохранён");
  }

  function remove(order: Order) {
    const restore = orders.remove(order.id);
    toast("Заказ удалён", { label: t.undo, onClick: restore });
  }

  const addButton = (
    <Button onClick={() => edit(null)}>
      <Plus className="size-5" />
      Новый заказ
    </Button>
  );

  return (
    <>
      <PageHeader title="Заказы">{addButton}</PageHeader>
      <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
        <Input
          label="Поиск"
          hideLabel
          type="search"
          placeholder="Клиент или изделие"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select
          label="Статус"
          hideLabel
          options={{ all: "Все статусы", ...statuses }}
          value={status}
          onChange={(event) => setStatus(event.target.value as Status | "all")}
        />
      </div>

      {!orders.ready ? null : orders.rows.length === 0 ? (
        <Empty title="Заказов пока нет" text="Добавьте первый, и он появится здесь со сроком и ценой.">
          {addButton}
        </Empty>
      ) : rows.length === 0 ? (
        <Empty title="Ничего не нашлось" text="Измените запрос или выберите другой статус." />
      ) : (
        <DataTable
          label="Заказы"
          rows={rows}
          columns={[
            {
              title: "Заказ",
              sort: (order) => order.client,
              cell: (order) => (
                <>
                  <span className="block font-medium">{order.client}</span>
                  <span className="text-muted">{order.item}</span>
                </>
              ),
            },
            {
              title: "Статус",
              wide: true,
              cell: (order) => (
                <Badge tone={order.status === "work" ? "accent" : "neutral"}>{statuses[order.status]}</Badge>
              ),
            },
            { title: "Срок", wide: true, sort: (order) => order.due, cell: (order) => day(order.due) },
            { title: "Цена", align: "end", sort: (order) => order.price, cell: (order) => money.format(order.price) },
          ]}
          actions={(order) => (
            <Menu
              trigger={
                <Button variant="quiet" size="icon" aria-label={`Действия: ${order.client}`}>
                  <Ellipsis className="size-5" />
                </Button>
              }
              items={[
                { label: "Изменить", icon: <Pencil />, onSelect: () => edit(order) },
                { label: "Удалить", icon: <Trash2 />, danger: true, onSelect: () => remove(order) },
              ]}
            />
          )}
        />
      )}

      <Dialog title={editing ? "Изменить заказ" : "Новый заказ"} open={open} onOpenChange={setOpen}>
        <OrderForm key={editing?.id} order={editing} onSave={save} />
      </Dialog>
    </>
  );
}

function OrderForm({ order, onSave }: { order: Order | null; onSave: (values: Omit<Order, "id">) => void }) {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    onSave({
      client: form.client.trim(),
      item: form.item.trim(),
      price: Number(form.price),
      due: form.due,
      status: form.status as Status,
    });
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      <Input label="Клиент" name="client" required pattern=".*\S.*" defaultValue={order?.client} />
      <Input label="Изделие" name="item" required pattern=".*\S.*" defaultValue={order?.item} />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Цена, ₽" name="price" type="number" min={0} required defaultValue={order?.price} />
        <Input label="Срок" name="due" type="date" required defaultValue={order?.due} />
      </div>
      <Select label="Статус" name="status" options={statuses} defaultValue={order?.status ?? "new"} />
      <div className="mt-2 flex justify-end gap-2">
        <DialogClose render={<Button variant="quiet">{t.cancel}</Button>} />
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
}
