import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: Request) {
    try {
        const { eventId, expense } = await request.json();
        const supabase = await createClient();

        const { data, error } = await supabase.from("event_plan_expenses").insert({
            event_plan_id: eventId,
            amount: Number(expense.expense),
            is_expense: expense.isExpense,
            line_item: expense.lineItem,
            to_whom: expense.toWhom,
            date: expense.date || new Date().toISOString(),
            notes: expense.notes,
            id: expense.id
        }).select();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ data }, { status: 201 });
    } catch (error) {
        console.error('Server error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const { id } = await request.json();
    const supabase = await createClient();

    const { error } = await supabase.from("event_plan_expenses").delete().eq("id", id);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Expense deleted successfully" }, { status: 200 });
}

export async function PUT(request: Request) {
    try {
        const { id, expense } = await request.json();
        const supabase = await createClient();
        
        const { data, error } = await supabase
            .from("event_plan_expenses")
            .update({
                amount: Number(expense.expense),
                is_expense: expense.isExpense,
                line_item: expense.lineItem,
                to_whom: expense.toWhom,
                date: expense.date || new Date().toISOString(),
                notes: expense.notes
            })
            .eq('id', id)
            .select();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ data }, { status: 200 });
    } catch (error) {
        console.error('Server error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}