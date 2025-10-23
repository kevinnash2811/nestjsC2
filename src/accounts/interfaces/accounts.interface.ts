export interface view_detail {
    subtab:               Subtab[];
    panel_subtab:         PanelSubtab[];
    panel_assigned_users: PanelAssignedUsers;
    view_list:            view_list;
}

export interface PanelAssignedUsers {
    enabled: boolean;
    search:  number;
}

export interface PanelSubtab {
    label:   string;
    enabled: boolean;
}

export interface Subtab {
    label:   string;
    module:  string;
    enabled: boolean;
}

export interface view_list {
    delete: boolean,
    update: boolean,
    create: boolean,
    read: boolean
}
