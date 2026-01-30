import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../../../ticket.service';
import { Ticket } from '../../../ticket.model';

@Component({
    selector: 'app-ticket-edit-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './ticket-edit-modal.component.html',
})
export class TicketEditModalComponent implements OnChanges {
    @Input() ticketId: number | null = null;
    @Output() close = new EventEmitter<void>();
    @Output() saved = new EventEmitter<void>();

    ticket: Ticket = {
        title: '',
        status: 'pending'
    };
    isLoading = false;

    constructor(private ticketService: TicketService) { }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['ticketId'] && this.ticketId) {
            this.loadTicket(this.ticketId);
        }
    }

    loadTicket(id: number) {
        this.isLoading = true;
        this.ticketService.getTicket(id).subscribe({
            next: (ticket) => {
                this.ticket = ticket;
                this.isLoading = false;
            },
            error: (err) => {
                console.error(err);
                this.isLoading = false;
                this.close.emit(); // Close on error
            }
        });
    }

    onSubmit() {
        if (!this.ticketId) return;
        this.isLoading = true;
        this.ticketService.updateTicket(this.ticketId, this.ticket).subscribe({
            next: () => {
                this.isLoading = false;
                this.saved.emit();
                this.close.emit();
            },
            error: (err) => {
                console.error(err);
                this.isLoading = false;
            }
        });
    }

    onCancel() {
        this.close.emit();
    }
}
